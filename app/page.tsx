import Hello from "@/components/hello";

const Home = () => {
  console.log("What type of component am I?");

  return (
    <main>
      <div>Welcome to NextJs</div>
      <Hello />
    </main>
  );
};

export default Home;
