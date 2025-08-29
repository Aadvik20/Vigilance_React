export default function SignatureSection() {
  return (
    <div className="signature-section border-2 border-indigo-200 rounded-xl p-6 text-center mt-8">
      <h3 className="font-bold text-lg mb-4">Official Certification</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="signature-field border p-4 rounded-lg">
          <label className="block font-semibold mb-2">Name of the CVO</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Enter Chief Vigilance Officer Name" />
        </div>
        <div className="signature-field border p-4 rounded-lg">
          <label className="block font-semibold mb-2">Signature & Seal of CVO</label>
          <input type="text" className="w-full border p-2 rounded" placeholder="Digital Signature/Official Seal" />
        </div>
      </div>
    </div>
  );
}
