import TabList from "./components/TabList";

function App() {
  return (
    <>
      <TabList
        data={[
          {
            buttonText: "Angular",
            title: "fraimwork Angular",
            text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. ",
          },
          {
            buttonText: "React",
            title: "library React",
            text: "Lorem  dolor sit amet consectetur, adipisicing. ",
          },
          {
            buttonText: "Vue",
            title: "Vue js",
            text: "Lorem ipsum dolor   consectetur, adipisicing elit. ",
          },
        ]}
      />
    </>
  );
}

export default App;
