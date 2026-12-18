# psql resume

My resume as an interactive `psql` session. Type SQL, or click the suggested commands below the terminal

**Live:** https://victornagibator.github.io/resume/

```
resume=# SELECT * FROM about_me;
resume=# \dx
resume=# SELECT * FROM projects;
resume=# SELECT hire('viktor');
```

## Features

- Resume tables you can `SELECT` from, plus `psql` commands such as `\d`, `\dx` and `\conninfo`
- Command history, Tab completion and `Ctrl+L`
- English and Russian, with a PDF version of the resume in each
- Achievements for exploring, saved in `localStorage`

Type `help` to see the main commands. Add `?lang=en` or `?lang=ru` to the URL to link to a specific language.

## Running locally

Plain HTML, CSS and JavaScript modules, with no dependencies or build step. Modules don't load over `file://`, so use any static server:

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Structure

| Path | Contents |
| --- | --- |
| `js/content/` | Resume text: `en.js`, `ru.js` and shared facts in `common.js` |
| `js/commands.js` | Supported commands and tables |
| `js/terminal.js` | Terminal widget: output, input, history, completion |
| `js/tables.js` | `psql`-style table formatting |
| `js/achievements.js` | Achievements and visitor progress |
| `js/app.js` | Ties everything together |