import app from "./app";

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 GHBikes API is running on http://localhost:${PORT}`);
});
