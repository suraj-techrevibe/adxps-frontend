"use client";

import { Trash2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";

interface DeleteAccountModalProps {
    open: boolean;
    onConfirm: () => void;
    onBack: () => void;
}

export function DeleteAccount({ open, onConfirm, onBack }: DeleteAccountModalProps) {
    return (
        <Dialog open={open} onOpenChange={onBack}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <div className="w-28 h-28 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <Trash2 size={48} className="text-red-500" strokeWidth={1.8} />
                    </div>
                    <DialogTitle className="text-red-600 text-3xl font-extrabold text-center leading-tight">
                        Delete Account
                    </DialogTitle>
                    <DialogDescription className="text-gray-500 text-base text-center leading-relaxed">
                        This action cannot be undone. All your data, including events, bookings, and personal information will be permanently deleted.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="flex gap-4 w-full">
                    <button
                        onClick={onConfirm}
                        className="flex-1 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold text-base py-4 rounded-2xl transition-colors"
                    >
                        Delete Account
                    </button>
                    <button
                        onClick={onBack}
                        className="flex-1 border-2 border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-base py-4 rounded-2xl transition-colors"
                    >
                        Cancel
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}