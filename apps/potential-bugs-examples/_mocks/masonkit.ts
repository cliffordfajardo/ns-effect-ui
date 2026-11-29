class StubView {}
export const View = Object.assign(class extends StubView {}, { preflight: false });
export {
  StubView as Abbr, StubView as Address, StubView as Article, StubView as Aside,
  StubView as B, StubView as Bdi, StubView as Bdo, StubView as Blockquote, StubView as Br,
  StubView as Cite, StubView as Code, StubView as Dd, StubView as Del, StubView as Details,
  StubView as Dfn, StubView as Div, StubView as Dl, StubView as Dt, StubView as Em,
  StubView as Fieldset, StubView as Figcaption, StubView as Figure, StubView as Footer,
  StubView as Form, StubView as Header, StubView as Hgroup, StubView as Hr,
  StubView as I, StubView as Img, StubView as Input, StubView as Ins, StubView as Legend,
  StubView as Link, StubView as Main, StubView as Mark, StubView as Nav, StubView as Ol,
  StubView as Output, StubView as P, StubView as Picture, StubView as Pre, StubView as Q,
  StubView as S, StubView as Samp, StubView as Scroll, StubView as Section, StubView as Small,
  StubView as Span, StubView as Strong, StubView as Sub, StubView as Summary, StubView as Sup,
  StubView as TextArea, StubView as Time, StubView as U, StubView as Ul, StubView as Var,
};
