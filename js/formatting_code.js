
function getCode(section, name){
    return py_scripts[section][name];
}

//Enlève l'indentation en surplus
function dedent(code){
    const lines = code.split("\n"); //découpe le string par ligne et renvoit un tableau
    while(lines.length && !lines[0].trim()) lines.shift(); //shift tant que la première ligne est vide
    while(lines.length && !lines[lines.length-1].trim()) lines.pop();
    const minIndent = Math.min(
        ...lines.filter(l => l.trim()).map(l => l.match(/^(\s*)/)[1].length)); //compte le nombre d'espces au début de chaque ligne non-vide, ... spread operator décompose le tableau en arg séparés
        return lines.map(l => l.slice(minIndent)).join("\n") //coupe les espaces d'indentation communs (le min d'espace, les lignes avec + d'espaces garde le surplus, on conserve la structure du code) et recolle les lignes avec \n à la fin de chacune
}

function syntaxHighlighting(code){
    code = code 
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
    const tokens = new RegExp("(#.*$)|" + //commentaire : commence par #, .* string quelconque, $ jusqu'à la fin de la ligne 
        "(\".*?\"|'.*?')|" + //string : quelconque string entre crochet, ? prend la chaîne la plus petite possible 
        "\\b\\d+(\\.\\d+)?\\b|" + //nombre: \b limite le mot, \d+ chiffre(s), (\.\d+)? parie décimale optionelle 
        "\\b[a-zA-Z_][a-zA-Z0-9_]*\\b|"+ //identifiant (variable, fonction, nom) :  lettre ou _ suivit de lettre ou chiffre ou _ 
        "[()\[\]\+\-*/=,]", //symbole 
        "gm"); //g : global, m : multiline
    const kw = new Set (["import","as","from", "for", "in", "def", "return", "if", "else","elif", "while"]);
    const lib = new Set (["np","numpy","js_vars","scipy"]); 
    
    return code.replace(tokens, (match)=> {
        if (match.startsWith("#")){
            return `<span class="commentaire">${match}</span>`;
        }
        if (match.startsWith('"')&& match.endsWith('"') || match.startsWith("'")&& match.endsWith("'")){
            return `<span class="str">${match}</span>`;
        }
        if (/^\d+(\.\d+)?$/.test(match)){ //^ pour début de chaîne 
            return `<span class="number">${match}</span>`;
        }
        if (kw.has(match)){
            return `<span class="kw">${match}</span>`;
        }
        if (lib.has(match)){
            return `<span class="lib">${match}</span>`
        }
        return match; 
    }); 
}      

function loadCode(blockID, section, name){
    const block = document.getElementById(blockID);
    const content = block.querySelector(".pycode-inner");
    const code = getCode(section, name);
    content.innerHTML = syntaxHighlighting(dedent(code));
}

loadCode("code-1", "blessing", "graph1");
loadCode("code-2", "curse", "setup")
loadCode("code-3", "curse", "graph2");
loadCode("code-4", "curse", "graph1");