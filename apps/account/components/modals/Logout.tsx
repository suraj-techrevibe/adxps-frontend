"use client";

import { LogOut } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@workspace/ui/components/dialog";

interface LogoutModalProps {
    open: boolean;
    onConfirm: () => void;
    onBack: () => void;
}

export function Logout({ open, onConfirm, onBack }: LogoutModalProps) {
    return (
        <Dialog open={open} onOpenChange={onBack}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <div className="w-28 h-28 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                        <LogOut size={48} className="text-amber-400" strokeWidth={1.8} />
                    </div>
                    <DialogTitle className="text-[#1e3a5f] text-3xl font-extrabold text-center leading-tight">
                        Are you sure you want to logout?
                    </DialogTitle>
                    <DialogDescription className="text-gray-500 text-base text-center leading-relaxed">
                        You have unsaved changes. If you log out now, changes will be lost.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex gap-4 w-full">
                    <button
                        onClick={onConfirm}
                        className="flex-1 bg-[#1e3a5f] hover:bg-[#1a3356] active:bg-[#152b47] text-white font-semibold text-base py-4 rounded-2xl transition-colors"
                    >
                        Confirm
                    </button>
                    <button
                        onClick={onBack}
                        className="flex-1 border-2 border-[#1e3a5f] hover:bg-[#1e3a5f]/5 text-[#1e3a5f] font-semibold text-base py-4 rounded-2xl transition-colors"
                    >
                        Back
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
