import DeepButton from "./DeepButton";

export default function Layout() {
    return(
        <div style={{padding : "16px"}}>
            <h2>My Page</h2>
            <p>This page has a deeply nested button that can toggle theme.</p>
            <Section/>
        </div>
    )
}

function Section() {
  return (
    <div style={{ border: "1px solid #ccc", padding: 12, marginTop: 8 }}>
      <h3>Section</h3>
      <Card />
    </div>
  );
}

function Card() {
  return (
    <div style={{ border: "1px dashed #aaa", padding: 12 }}>
      <p>Deep inside the tree...</p>
      <DeepButton />
    </div>
  );
}