export default function Messi() {
  const art = `
           ██████████
         ██░░░░░░░░░░██
        ██░░░░░░░░░░░░██
        ██░░██░░░░██░░██
        ██░░░░░▄░░░░░░██
        ██░░░░███░░░░░██
         ██░░░░░░░░░░██
    ██████████████████████
   ██░░░░░░░░░░░░░░░░░░░██
  ██░░░░░░░░░░░░░░░░░░░░░██
 ██░░░░░░░░░░░░░░░░░░░░░░░██
██░░░░░░░░░░░░░░░░░░░░░░░░░██
 ██░░░░░░░░░░░░░░░░░░░░░░░██
  ██░░░░░░░░░░░░░░░░░░░░░██
      ████░░░░░░░░░████
     ██░░░██░░░░██░░░██
    ██░░░░░██░░██░░░░░██
    ██░░░░░░████░░░░░░██
    ██░░░░░░░░░░░░░░░░██
     ██████████████████

        G O A T 🐐
       L I O N E L
         M E S S I
  `;

  return (
    <section className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">La Pulga</h2>
      <pre className="text-black text-xs leading-tight font-mono whitespace-pre select-none">
        {art}
      </pre>
    </section>
  );
}
