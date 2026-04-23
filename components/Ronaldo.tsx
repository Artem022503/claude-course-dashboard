export default function Ronaldo() {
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

         S I U U U !
       C R I S T I A N O
         R O N A L D O
  `;

  return (
    <section className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">CR7</h2>
      <pre className="text-black text-xs leading-tight font-mono whitespace-pre select-none">
        {art}
      </pre>
    </section>
  );
}
