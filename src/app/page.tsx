import { Clock } from "@/components/clock";
import { MaterialOutForm } from "@/components/material-out-form";

export default function Home() {
  return (
    <div className="min-h-dvh flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-center">
            Catat Material Keluar
          </h1>
          <Clock className="text-center" />
        </div>
        <MaterialOutForm />
      </div>
    </div>
  );
}
