import Link from "next/link";

import { AlertTriangleIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AlertColors() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">
      <Alert className=" flex flex-col justify-between items-center gap-8 border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
        <div className="flex items-center gap-4">
          <AlertTriangleIcon  />
          <AlertTitle className="font-bold text-lg md:text-2xl lg:text-3xl text-amber-900 dark:text-amber-50">
            Movie Not Found
          </AlertTitle>
        </div>
        <AlertDescription className="text-amber-900 text-md md:text-lg dark:text-amber-50">
          The movie you are looking for does not exist or has been removed.
          <span><Link href={"/movies"}>Go back</Link></span>
        </AlertDescription>
      </Alert>
    </div>
  );
}
