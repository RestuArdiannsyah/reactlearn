import { useRouteError, Link } from "react-router-dom";

const NotFoundPage = () => {
  const error = useRouteError();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 text-center px-6">
      <h1 className="text-6xl font-bold text-emerald-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Oops! Halaman tidak ditemukan 😢
      </h2>
      <p className="text-gray-500 mb-6">
        {error?.statusText || error?.message || "Sepertinya halaman yang kamu cari tidak tersedia."}
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition duration-300"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
};

export default NotFoundPage;
