import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Download } from 'lucide-react';
import { useState } from "react";

const Index = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email }]);

      if (error) throw error;

      toast({
        title: "Successfully joined waitlist!",
        description: "We'll notify you when we launch.",
      });
      setEmail("");
      setHasSubmitted(true);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error joining waitlist",
        description: error.message === "duplicate key value violates unique constraint \"waitlist_email_key\""
          ? "This email is already on the waitlist."
          : "Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen ">
      <Navbar />
      <main className="relative pt-32 pb-16 sm:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            The ADHD Productivity App
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Use the tools that actually work for you,
            <br />
            Optimal is the best way to get things done.
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-12 px-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-72 px-6 py-3 bg-white text-black rounded-md hover:bg-white/90 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Joining..." : "Join Waitlist"}
              </button>
            </div>
          </form>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 min-h-[52px] transition-opacity duration-300 ${hasSubmitted ? 'opacity-100' : 'opacity-0'}`}>
            <button className="inline-flex items-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg text-black bg-white hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl">
              <Download className="w-4 h-4 mr-2" />
              Try Web Demo
            </button>
            
            <button className="inline-flex items-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg text-black bg-white hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl">
              <Download className="w-4 h-4 mr-2" />
              Download Demo for Mac
            </button>
          </div>

          <div className="mt-24 relative">
              <img
                src="/lovable-uploads/task-list.png"
                alt="Task List"
                className="w-full h-full object-contain"
              />
          </div>

          <div className="mt-24 mb-32">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
              Compare Features
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-12">
              See how Optimal stacks up against other productivity tools
            </p>
            
            <div className="overflow-x-auto">
              <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden border border-white/10 rounded-xl shadow-md">
                  <table className="min-w-full divide-y divide-white/10">
                    <thead className="bg-black/40">
                      <tr>
                        <th scope="col" className="py-6 px-6 text-left text-lg font-medium text-white">
                          Features
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">O</span>
                            </div>
                            <span className="text-white font-medium">Optimal</span>
                          </div>
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">S</span>
                            </div>
                            <span className="text-white font-medium">Sunsama</span>
                          </div>
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">M</span>
                            </div>
                            <span className="text-white font-medium">Motion</span>
                          </div>
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">S</span>
                            </div>
                            <span className="text-white font-medium">Structured</span>
                          </div>
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">O</span>
                            </div>
                            <span className="text-white font-medium">Omnifocus</span>
                          </div>
                        </th>
                        <th scope="col" className="py-6 px-6 text-center">
                          <div className="flex flex-col items-center">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-2">
                              <span className="text-white font-bold">T</span>
                            </div>
                            <span className="text-white font-medium">Todoist</span>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-black/20 divide-y divide-white/10">
                      {[
                        { feature: "Daily Planning", apps: [true, false, false, false, false, false] },
                        { feature: "Daily Shutdown", apps: [true, false, false, false, false, false] },
                        { feature: "Weekly Objectives", apps: [true, false, false, false, false, false] },
                        { feature: "Today View", apps: [true, false, false, false, false, false] },
                        { feature: "Focus mode", apps: [true, false, false, false, false, false] },
                        { feature: "Timeboxing", apps: [true, true, true, true, false, false] },
                        { feature: "Email Forwarding", apps: [true, false, false, false, false, false] },
                        { feature: "Email Courses", apps: [true, false, false, false, false, false] }
                      ].map((row, rowIndex) => (
                        <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-black/10" : ""}>
                          <td className="py-4 px-6 text-sm font-medium text-white">
                            {row.feature}
                          </td>
                          {row.apps.map((supported, colIndex) => (
                            <td key={colIndex} className="py-4 px-6 text-center">
                              {supported ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500/20 rounded-full">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                </span>
                              ) : (
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-red-500/10 rounded-full">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                  </svg>
                                </span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-32 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Tab, tab, tab
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-12">
              VisualQuest lets you breeze through changes by predicting
              your next edit.
            </p>
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/30 via-orange-500/30 to-purple-600/30 rounded-2xl"></div>
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/lovable-uploads/c726b247-3082-4c0f-973b-fc392fad4caf.png"
                  alt="Code Preview"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-32 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              AI-Powered Intelligence
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-12">
              Let AI handle the heavy lifting while you focus on what matters most:
              building great software.
            </p>
            <div className="relative rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/30 via-orange-500/30 to-green-500/30 rounded-2xl"></div>
              <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="/lovable-uploads/168647eb-8c04-4108-89bf-7b649932346e.png"
                  alt="AI Features"
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-32 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Build software faster
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-6">
              Intelligent, fast, and familiar, VisualQuest is the best way to code with AI.
            </p>
            <button className="mb-16 px-6 py-2 bg-white text-black rounded-full hover:bg-white/90 transition-all duration-200">
              See more features
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-4">Frontier Intelligence</h3>
                <p className="text-white/80 mb-8">
                  Powered by a mix of purpose-built and frontier models, VisualQuest is smart and fast.
                </p>
                <img
                  src="/lovable-uploads/a5b9d083-76a5-446a-9c52-180771bfe48e.png"
                  alt="Frontier Intelligence"
                  className="w-24 h-24 mx-auto"
                />
              </div>
              
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-4">Feels Familiar</h3>
                <p className="text-white/80 mb-8">
                  Import all your extensions, themes, and keybindings in one click.
                </p>
                <img
                  src="/lovable-uploads/a5b9d083-76a5-446a-9c52-180771bfe48e.png"
                  alt="Feels Familiar"
                  className="w-24 h-24 mx-auto"
                />
              </div>
              
              <div className="bg-black/30 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold text-white mb-4">Privacy Options</h3>
                <p className="text-white/80 mb-8">
                  If you enable Privacy Mode, your code is never stored remotely. VisualQuest is SOC 2 certified.
                </p>
                <img
                  src="/lovable-uploads/a5b9d083-76a5-446a-9c52-180771bfe48e.png"
                  alt="Privacy Options"
                  className="w-24 h-24 mx-auto"
                />
              </div>
            </div>
          </div>

          <div className="mt-32 text-center">
            <div className="bg-black/30 backdrop-blur-sm rounded-3xl p-8 border border-white/10 text-left">
              <div className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">
                Blog
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Iterating with Shadow Workspaces
                  </h2>
                  <p className="text-lg text-white/80 mb-8">
                    Hidden windows and kernel-level folder proxies to let AIs iterate on code without affecting the user.
                  </p>
                  <button className="px-6 py-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all duration-200 text-sm font-medium">
                    KEEP READING
                  </button>
                  
                  <div className="flex items-center mt-8 space-x-4">
                    <img
                      src="/lovable-uploads/a8f85afc-ab21-4656-b777-bc8166699e3a.png"
                      alt="Author"
                      className="w-12 h-12 rounded-full border border-white/10"
                    />
                    <div>
                      <div className="text-white">Posted by Arvid</div>
                      <div className="text-white/60 text-sm">19 minutes read</div>
                    </div>
                  </div>
                </div>
                
                <div className="relative rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-orange-500 to-green-500 opacity-90 rounded-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
