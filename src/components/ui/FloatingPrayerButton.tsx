import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { X, Send, Heart } from "lucide-react";

export default function FloatingPrayerButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({ request: "", anonymous: false });
    const [submitted, setSubmitted] = useState(false);

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Show after ~400px scroll (approx 30-40% of hero or initial fold)
        if (latest > 400) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you would send this data to your backend
        console.log("Prayer Request:", formData);
        setSubmitted(true);
        setTimeout(() => {
            setIsOpen(false);
            setSubmitted(false);
            setFormData({ request: "", anonymous: false });
        }, 2000);
    };

    return (
        <>
            <AnimatePresence>
                {/* Only show when scrolled OR when modal is open (to keep it accessible or managed) */}
                {/* Actually, if modal is open, we might want to hide the button or keep it? 
                    Usually button hides when modal opens. Let's keep button visible only if not open and scrolled.
                */}
                {(isVisible && !isOpen) && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5, y: 20 }}
                        animate={{ opacity: 1, scale: 0.85, y: 0 }} // 15% smaller (scale 0.85)
                        exit={{ opacity: 0, scale: 0.5, y: 20 }}
                        whileHover={{ scale: 0.9 }}
                        whileTap={{ scale: 0.8 }}
                        onClick={() => setIsOpen(true)}
                        // 20px margin (bottom-5 right-5)
                        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2 bg-[#FFD400] text-black font-bold rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:bg-[#E6C200] transition-colors duration-300 font-[family-name:var(--font-inter)] text-[13px]"
                    >
                        <Heart className="w-3.5 h-3.5 fill-black" />
                        Need Prayer Now?
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Modal Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 sm:p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-md bg-[#0C0C0E] border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 p-2 text-white/40 hover:text-white transition-colors"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {!submitted ? (
                                <>
                                    <div className="mb-6">
                                        <h3 className="text-xl font-bold text-white mb-2">How can we pray for you?</h3>
                                        <p className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                                            Share your burden. We have a team praying daily.
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <textarea
                                            value={formData.request}
                                            onChange={(e) => setFormData({ ...formData, request: e.target.value })}
                                            placeholder="Type your prayer request here..."
                                            className="w-full h-32 px-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-[#F6CF4B]/50 focus:bg-white/[0.05] transition-all resize-none text-sm font-[family-name:var(--font-inter)]"
                                            required
                                        />

                                        <label className="flex items-center gap-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.anonymous ? 'bg-[#FFD400] border-[#FFD400]' : 'border-white/20 group-hover:border-white/40'}`}>
                                                {formData.anonymous && <div className="w-2.5 h-2.5 bg-black rounded-[1px]" />}
                                            </div>
                                            <input
                                                type="checkbox"
                                                checked={formData.anonymous}
                                                onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                                                className="hidden"
                                            />
                                            <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors font-[family-name:var(--font-inter)]">
                                                Keep this anonymous
                                            </span>
                                        </label>

                                        <button
                                            type="submit"
                                            className="w-full flex items-center justify-center gap-2 h-11 bg-[#FFD400] text-black font-bold rounded-xl hover:bg-[#E6C200] transition-colors shadow-[0_2px_10px_rgba(0,0,0,0.2)] text-sm"
                                        >
                                            <Send className="w-4 h-4" />
                                            Send Request
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="py-12 text-center">
                                    <div className="w-16 h-16 bg-[#FFD400]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Heart className="w-8 h-8 text-[#FFD400] fill-current" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Prayer Received</h3>
                                    <p className="text-sm text-white/60 font-[family-name:var(--font-inter)] max-w-xs mx-auto">
                                        We are lifting this up to God. You are not alone.
                                    </p>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
