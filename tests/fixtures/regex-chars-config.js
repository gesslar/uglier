import uglify from "@gesslar/uglier"

export default [
  ...uglify({
    with: [
      "lints-js",
      "node",
      "react",
      "react+", // name containing a regex quantifier
    ],
    options: {
      "react": {
        files: ["client/**/*.jsx"]
      },
      "react+": {
        files: ["extra/**/*.jsx"]
      }
    }
  })
]
