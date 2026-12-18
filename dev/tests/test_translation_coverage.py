"""Check real source messages, analysis policies and composed progress in FR/EN/DE."""
import ast
import json
from pathlib import Path
import re
import shutil
import subprocess
from types import SimpleNamespace
import unittest

from notion_compatibility import BLOCKS, PROPERTIES, VIEWS, assess
from notion_content import Content
from page_text import activate

ROOT = Path(__file__).resolve().parents[2]


def source_text(node):
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return node.value
    if isinstance(node, ast.JoinedStr):
        return ''.join(source_text(part) for part in node.values)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        return source_text(node.left) + source_text(node.right)
    return '7'


@unittest.skipUnless(shutil.which('node'), 'Node.js is optional')
class TranslationCoverageTests(unittest.TestCase):
    def run_js(self, body, data):
        setup = r"""
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={navigator:{language:'fr'},localStorage:{getItem:()=>null}};
const code=fs.readFileSync(process.argv[1],'utf8').replace('  global.Any2AnyI18n=',
  '  global.catalogTemplates=templates;global.Any2AnyI18n=');
vm.runInNewContext(code,ctx);
const t=ctx.Any2AnyI18n.t,data=JSON.parse(fs.readFileSync(0,'utf8'));
"""
        subprocess.run(['node', '-e', setup+body, str(ROOT/'app/static/i18n.js')],
                       input=json.dumps(data), capture_output=True, text=True, check=True)

    def test_analysis_explanations_and_catalog_placeholders(self):
        notes = [value[1] for policy in (BLOCKS, PROPERTIES, VIEWS) for value in policy.values()]
        notes += assess({}, {})['notes']
        self.run_js(r"""
for(const s of data)for(const lang of ['en','de'])assert.notStrictEqual(t(s,lang),s,s);
for(const catalog of [ctx.Any2AnyI18n.messages,ctx.catalogTemplates]){
  for(const [key,pair] of Object.entries(catalog)){
    assert.strictEqual(pair.length,2,key);
    for(const text of pair){
      assert(text.trim(),key);
      assert.strictEqual((text.match(/\{\}/g)||[]).length,(key.match(/\{\}/g)||[]).length,key);
    }
  }
}
""", notes)

    def test_backend_french_messages_have_both_translations(self):
        french = re.compile(r'[éèêëàâîïôùûçœÉÀ]|\b(?:Aucun|Aucune|Erreur|Impossible|objet|espace|propriété|Propriété|Vue|Lecture|Connexion|Sélectionnez|Créer|Importer|Annuler|Fichier)\b')
        # Source demo titles, a Windows socket state and a brand are data, not UI.
        data = {'Anytype-Anytwo Importer', 'ÉCOUTE', 'ignorés', 'Ma bibliothèque',
                'Films à voir', 'Idées de lecture', 'Réunion du lundi'}
        messages = set()
        for path in (ROOT/'app').glob('*.py'):
            if path.name in ('page_text.py', 'notion_demo.py'):
                continue
            tree = ast.parse(path.read_text(encoding='utf-8-sig'))
            parents = {child: node for node in ast.walk(tree) for child in ast.iter_child_nodes(node)}
            for node in ast.walk(tree):
                if not (isinstance(node, (ast.JoinedStr, ast.BinOp)) or
                        isinstance(node, ast.Constant) and isinstance(node.value, str)):
                    continue
                if isinstance(parents.get(node), (ast.JoinedStr, ast.BinOp)):
                    continue
                text = source_text(node).strip()
                if (len(text)>3 and french.search(text) and '\n' not in text and
                    not text.startswith(('<', 'http', '/')) and text not in data and
                    text != 'Fichiers non importés7'):
                    messages.add(text)
        self.assertGreater(len(messages), 400)
        self.run_js("for(const s of data)for(const lang of ['en','de'])assert.notStrictEqual(t(s,lang),s,s);",
                    sorted(messages))

    def test_nested_errors_metrics_and_source_names(self):
        self.run_js(r"""
assert.strictEqual(t('Erreur : Vue non convertie : Filtre booléen non transposable','en'),
  'Error: View not converted: Boolean filter cannot be mapped');
assert.strictEqual(t('Erreur : Vue non convertie : Filtre booléen non transposable','de'),
  'Fehler: Ansicht nicht konvertiert: Boolescher Filter kann nicht übertragen werden');
const progress='12 s · 47 requête(s) Notion · 3 lecture(s) réutilisée(s) · Recherche des descendants · 8 page(s), 90 bloc(s) · Requêtes : pages : 1, blocs : 46 · lecture seule.';
assert.strictEqual(t(progress,'en'),'12 s · 47 Notion request(s) · 3 reused read(s) · Finding descendants · 8 page(s), 90 block(s) · Requests: pages : 1, blocks : 46 · read-only.');
assert.strictEqual(t(progress,'de'),'12 s · 47 Notion-Anfrage(n) · 3 wiederverwendete Lesevorgänge · Unterelemente werden ermittelt · 8 Seite(n), 90 Block/Blöcke · Anfragen: Seiten : 1, Blöcke : 46 · nur Lesezugriff.');
for(const lang of ['en','de']){
  assert(t('Réutilisé : Import terminé',lang).endsWith('Import terminé'));
  assert(t('Créer l’espace « Erreur »',lang).includes('Erreur'));
  assert.strictEqual(t(progress,'fr'),progress);
}
""", {})


class PageNoticeTranslationTests(unittest.TestCase):
    def tearDown(self):
        activate('fr')

    def test_missing_notion_attachment_is_localized_without_translating_its_name(self):
        engine = SimpleNamespace(issues=lambda oid:set(), blocks={}, check=lambda:None, media=lambda *args:None)
        block = {'id':'file', 'type':'file', 'file':{'type':'external',
                 'external':{'url':'https://example.com/doc.pdf'}, 'name':'Résumé.pdf'}}
        for lang, expected in [('fr','Pièce jointe non récupérée'), ('en','Attachment not downloaded'),
                               ('de','Anhang nicht heruntergeladen')]:
            activate(lang)
            rendered = Content(engine, 'page').render([block])
            self.assertIn(expected, rendered)
            self.assertIn('Résumé', rendered)
