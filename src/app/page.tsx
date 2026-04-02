"use client";

import { useState } from "react";

export default function FabricSourcingPage() {
  const [form, setForm] = useState({
    garmentType: "",
    performanceRequirements: "",
    sustainabilityPreferences: "",
    budget: "",
    countryOfManufacture: "",
  });
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data.result || data.error || "An error occurred.");
    } catch {
      setResult("Failed to generate. Please try again.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-amber-500/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center">
              <span className="text-xl">🧵</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              AI Fabric & Material <span className="text-amber-400">Sourcing Report</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm">Get fabric recommendations, supplier types, and sustainability ratings for your garments</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1.5">Garment Type</label>
            <input name="garmentType" value={form.garmentType} onChange={handleChange}
              placeholder="e.g. Activewear leggings, tailored blazer, denim jacket"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors" />
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1.5">Performance Requirements</label>
            <textarea name="performanceRequirements" value={form.performanceRequirements} onChange={handleChange} rows={2}
              placeholder="e.g. 4-way stretch, moisture-wicking, water-resistant, breathability"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1.5">Sustainability Preferences</label>
            <select name="sustainabilityPreferences" value={form.sustainabilityPreferences} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors">
              <option value="">Select sustainability level...</option>
              <option>Conventional only (no preference)</option>
              <option>Partially sustainable (some recycled/organic)</option>
              <option>Mostly sustainable (GOTS preferred)</option>
              <option>Fully sustainable (certifications required)</option>
              <option>Regenerative / Net-positive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1.5">Budget (per meter/yard)</label>
            <select name="budget" value={form.budget} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors">
              <option value="">Select fabric budget...</option>
              <option>Economy ($2-$6/meter)</option>
              <option>Standard ($6-$15/meter)</option>
              <option>Premium ($15-$30/meter)</option>
              <option>Luxury ($30-$80/meter)</option>
              <option>Ultra-Luxury ($80+/meter)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1.5">Country of Manufacture</label>
            <select name="countryOfManufacture" value={form.countryOfManufacture} onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-500 transition-colors">
              <option value="">Select country...</option>
              <option>Portugal</option>
              <option>Italy</option>
              <option>Turkey</option>
              <option>India</option>
              <option>China</option>
              <option>Vietnam</option>
              <option>Bangladesh</option>
              <option>Japan</option>
              <option>South Korea</option>
              <option>USA</option>
              <option>Multiple / Flexible</option>
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-amber-900/30">
            {loading ? "Generating Report..." : "Generate Sourcing Report"}
          </button>
        </form>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
          {result ? (
            <pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono">{result}</pre>
          ) : (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <div className="text-5xl mb-4 opacity-30">🧵</div>
              <p className="text-sm text-center">Your fabric sourcing report<br />will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
