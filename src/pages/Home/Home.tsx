const Home = () => {
  console.log(import.meta.env.VITE_API_BASE_URL);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Welcome to Aruvi Organics 🌿
      </h1>
    </div>
  );
};

export default Home;