"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const SIZE_CHART = [
  { size: "XS", bust: "32", waist: "25", hips: "35" },
  { size: "S", bust: "34", waist: "27", hips: "37" },
  { size: "M", bust: "36", waist: "29", hips: "39" },
  { size: "L", bust: "38", waist: "31", hips: "41" },
  { size: "XL", bust: "40", waist: "33", hips: "43" },
];

export function SizeGuideDialog() {
  return (
    <Dialog>
      <DialogTrigger className="text-xs font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground">
        Size Guide
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl italic">Size Guide</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">All measurements are in inches.</p>
        <table className="mt-2 w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="py-2 font-medium">Size</th>
              <th className="py-2 font-medium">Bust</th>
              <th className="py-2 font-medium">Waist</th>
              <th className="py-2 font-medium">Hips</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.map((row) => (
              <tr key={row.size} className="border-b border-border last:border-0">
                <td className="py-2 font-medium text-foreground">{row.size}</td>
                <td className="py-2">{row.bust}</td>
                <td className="py-2">{row.waist}</td>
                <td className="py-2">{row.hips}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DialogContent>
    </Dialog>
  );
}
