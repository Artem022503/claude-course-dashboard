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
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">CR7</h2>
      <pre className="text-black dark:text-gray-100 text-xs leading-tight font-mono whitespace-pre select-none">
        {art}
      </pre>
    </section>
  );
}
