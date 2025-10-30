export default function Footer() {
  return (
    <footer className="mt-16 bg-gray-100 border-t border-gray-200 py-6 text-center text-gray-600 text-sm">
      <p>© {new Date().getFullYear()} <span className="font-semibold">MyNextWeb</span>. All rights reserved.</p>
    </footer>
  );
}
