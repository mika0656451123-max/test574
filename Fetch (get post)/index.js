fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits')
.then(responce => responce.json())
.then(comits => alert(comits[0].author.login));