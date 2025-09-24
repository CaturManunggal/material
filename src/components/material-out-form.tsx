"use client";

import { useActionState, useEffect, useState } from "react";
import { FormInput } from "./form-input";
import { materialOut } from "@/app/_partials/action";
import { toast } from "sonner";
import { Button } from "./ui/button";

const STORAGE_KEY = "materialOutForm";

export const MaterialOutForm = () => {
  const [state, action] = useActionState(materialOut, undefined);

  // state untuk tiap field
  const [formData, setFormData] = useState({
    item: "",
    amount: "",
    location: "",
  });

  // load dari localStorage saat pertama kali render
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setFormData(JSON.parse(saved));
  }, []);

  // simpan ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  // reset jika berhasil submit
  useEffect(() => {
    if (state?.success) {
      toast.success("Berhasil catat material keluar");
      localStorage.removeItem(STORAGE_KEY);
      setFormData({ item: "", amount: "", location: "" });
    }
    if (state?.errors) toast.error(state.message);
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-4">
      <FormInput
        label="Item"
        type="text"
        placeholder="Item"
        required
        name="item"
        value={formData.item}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, item: e.target.value }))
        }
        error={state?.errors?.properties?.item?.errors}
      />
      <FormInput
        label="Jumlah"
        type="text"
        placeholder="Jumlah"
        required
        name="amount"
        value={formData.amount}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, amount: e.target.value }))
        }
        error={state?.errors?.properties?.amount?.errors}
      />
      <FormInput
        label="Lokasi"
        type="text"
        placeholder="Lokasi"
        required
        name="location"
        value={formData.location}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, location: e.target.value }))
        }
        error={state?.errors?.properties?.location?.errors}
      />
      <Button>Catat</Button>
    </form>
  );
};
