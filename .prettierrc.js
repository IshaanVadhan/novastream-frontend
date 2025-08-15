module.exports = {
  arrowParens: "avoid",
  bracketSameLine: true,
  bracketSpacing: true,
  tabWidth: 2,
  singleQuote: false,
  semi: true,
  trailingComma: "all",
  endOfLine: "auto",
  overrides: [
    {
      files: "*.{js,jsx,tsx,ts,scss,json,html}",
      options: {
        tabWidth: 2,
      },
    },
  ],
};
