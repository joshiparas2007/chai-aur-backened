const express = require('express');
const app = express();

const githubdata = {
  "current_user_url": "https://api.github.com/user",
  "current_user_authorizations_html_url": "https://github.com/settings/connections/applications{/client_id}",
  "authorizations_url": "https://api.github.com/authorizations",
  "code_search_url": "https://api.github.com/search/code?q={query}{&page,per_page,sort,order}"
};

const port = 4000;

app.get('/', (req, res) => {
  res.send('ok');
});

app.get('/hi', (req, res) => {
  res.send('Hello brother');
});

app.get('/github', (req, res) => {
  res.json(githubdata); // yahi main line hai
});

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
