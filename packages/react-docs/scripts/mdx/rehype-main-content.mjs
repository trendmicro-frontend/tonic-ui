export default function rehypeMainContent() {
  return (ast) => {
    ast.children = [
      {
        type: 'element',
        tagName: 'div',
        properties: {
          class: 'main-content',
        },
        children: ast.children,
      },
    ];
  };
}
