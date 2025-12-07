const heading = React.createElement("h1", { id: "heading" }, "Hello React!!!");

//create root to show content on page
const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "h1 tag"),
      React.createElement("h2", {}, "h2 tag"),
    ]),
  ],
  [
    React.createElement("div", { id: "child2" }, [
      React.createElement("h1", {}, "Hello from child2 h1"),
      React.createElement("h2", {}, "Hello from child2 h2"),
    ]),
  ]
);

root.render(parent);
