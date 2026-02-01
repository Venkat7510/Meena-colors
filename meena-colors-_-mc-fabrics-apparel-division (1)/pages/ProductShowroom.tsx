
import React, { useState } from 'react';
import { 
  Sparkles, Loader2, Image as ImageIcon, Search, Filter, 
  ChevronRight, ArrowRight, Download, Share2, TrendingUp, Info
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ProductShowroom: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<"1K" | "2K" | "4K">("1K");
  const [category, setCategory] = useState<"Infant" | "Youth" | "Adult">("Adult");
  const [searchTerm, setSearchTerm] = useState("");
  const [useTrending, setUseTrending] = useState(false);

  const categories = ["Infant", "Youth", "Adult"] as const;

  const handleGenerate = async () => {
    try {
      const hasKey = await (window as any).aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await (window as any).aistudio.openSelectKey();
      }

      setIsGenerating(true);
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
      
      const prompt = `Professional product photography of a premium ${category} ${searchTerm || 'apparel design'}, 100% cotton hosiery fabric, high quality texture, minimalist studio lighting, clean solid background, focus on ${useTrending ? 'trending fashion styles and modern cuts' : 'classic high-end design'}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "3:4",
            imageSize: imageSize
          },
          ...(useTrending ? { tools: [{ googleSearch: {} }] } : {})
        },
      });

      if (!response.candidates?.[0]?.content?.parts) {
        throw new Error("Invalid response");
      }

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (error: any) {
      console.error("Generation error:", error);
      if (error.message?.includes("entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("Generation failed. Please ensure a valid paid API key is selected.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700 bg-white">
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-10">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold text-slate-950 tracking-tighter leading-none uppercase">
                Product <span className="text-blue-600">Showroom.</span>
              </h1>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                Experience the next era of apparel sourcing. Use our AI-powered design engine to visualize custom garments with technical precision.
              </p>
            </div>

            <div className="space-y-8 bg-slate-50 p-8 rounded-sm border border-slate-100 shadow-sm">
              <div className="space-y-6">
                {/* Category Selector */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</label>
                  <div className="flex bg-white border border-slate-200 rounded-sm p-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`flex-1 py-2 text-[10px] font-bold rounded-sm transition-all ${
                          category === cat ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Term */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Garment Type</label>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input 
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="e.g. Slim Fit Polo, Oversized Hoodie"
                      className="w-full bg-white border border-slate-200 p-4 pl-11 rounded-sm text-xs font-bold text-slate-900 outline-none focus:border-blue-600 transition-all"
                    />
                  </div>
                </div>

                {/* Trending Grounding Toggle */}
                <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-sm">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className={`w-4 h-4 ${useTrending ? 'text-blue-600' : 'text-slate-300'}`} />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">Apply Trending Styles</span>
                  </div>
                  <button 
                    onClick={() => setUseTrending(!useTrending)}
                    className={`w-10 h-5 rounded-full transition-all relative ${useTrending ? 'bg-blue-600' : 'bg-slate-200'}`}
                  >
                    <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${useTrending ? 'left-6' : 'left-1'}`} />
                  </button>
                </div>

                {/* Resolution */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Output Resolution</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['1K', '2K', '4K'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setImageSize(size)}
                        className={`py-2 text-[10px] font-bold border rounded-sm transition-all ${
                          imageSize === size ? 'bg-slate-950 text-white border-slate-950' : 'bg-white text-slate-400 border-slate-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full py-5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-slate-950 shadow-xl transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Generating Collection...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Visualize Design</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-6 border-t border-slate-100 flex items-start space-x-3">
                <Info className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <p className="text-[9px] text-slate-400 font-bold uppercase leading-relaxed">
                  Generations use Gemini 3 Pro Vision for ultra-realistic fabric textures and precise garment construction details.
                </p>
              </div>
            </div>
          </div>

          {/* Visualization Area */}
          <div className="lg:col-span-8">
            <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-slate-50 border border-slate-100 shadow-2xl flex items-center justify-center group">
              {isGenerating ? (
                <div className="text-center space-y-6">
                  <div className="relative">
                    <div className="w-24 h-24 border-4 border-blue-50 border-t-blue-600 rounded-full animate-spin mx-auto" />
                    <ImageIcon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-blue-600" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-950">AI Engine Active</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Constructing {imageSize} Masterpiece</div>
                  </div>
                </div>
              ) : generatedImage ? (
                <>
                  <img 
                    src={generatedImage} 
                    className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-1000" 
                    alt="AI Generated Apparel Design" 
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-6">
                    <button className="p-4 bg-white rounded-full hover:scale-110 transition-transform shadow-xl">
                      <Download className="w-6 h-6 text-slate-950" />
                    </button>
                    <button className="p-4 bg-blue-600 rounded-full hover:scale-110 transition-transform shadow-xl">
                      <Share2 className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center space-y-6 p-12">
                  <div className="w-20 h-20 bg-white shadow-sm rounded-full flex items-center justify-center mx-auto border border-slate-100">
                    <ImageIcon className="w-10 h-10 text-slate-200" />
                  </div>
                  <div className="max-w-xs mx-auto">
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Ready to Visualize</h4>
                    <p className="text-sm text-slate-500 font-medium">Select a category and specify a style to generate high-resolution design concepts.</p>
                  </div>
                  <div className="flex justify-center pt-4">
                     <div className="flex space-x-4">
                        <div className="px-4 py-2 border border-slate-200 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-widest">100% Cotton</div>
                        <div className="px-4 py-2 border border-slate-200 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-widest">Seamless</div>
                     </div>
                  </div>
                </div>
              )}

              {/* Resolution Badge */}
              {generatedImage && !isGenerating && (
                <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-sm border border-slate-100 shadow-lg">
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 leading-none">AI Master {imageSize}</div>
                </div>
              )}
            </div>

            {/* Showcase Footnote */}
            <div className="mt-12 flex items-center justify-between border-t border-slate-100 pt-8">
              <div className="flex items-center space-x-4">
                 <div className="w-12 h-12 bg-slate-900 rounded-sm flex items-center justify-center text-white font-black text-xs uppercase italic">MC</div>
                 <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-950">Meena Colors Apparel Division</div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Design to Delivery Framework</div>
                 </div>
              </div>
              <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 hover:text-slate-950 transition-colors">
                <span>Request Sample Swatch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductShowroom;
