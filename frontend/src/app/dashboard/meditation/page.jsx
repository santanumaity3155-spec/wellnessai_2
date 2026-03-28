"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Plus,
  Trash2,
  Edit2,
  ToggleLeft,
  ToggleRight,
  X,
} from "lucide-react";

const STORAGE_KEY = "medications";

const EMPTY_FORM = {
  medication_name: "",
  dosage: "",
  times: ["08:00"],
  is_active: true,
};

export default function Medications() {
  const [reminders, setReminders] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  // Load data
  const loadReminders = () => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setReminders(data);
  };

  useEffect(() => {
    loadReminders();
  }, []);

  // Prevent scroll lock issue
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const saveData = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const handleSave = () => {
    if (!form.medication_name || !form.dosage) return;

    let data = [...reminders];

    if (editId) {
      data = data.map((i) =>
        i.id === editId ? { ...form, id: editId } : i
      );
    } else {
      data.push({ ...form, id: Date.now() });
    }

    saveData(data);
    loadReminders();
    setOpen(false);
    setForm(EMPTY_FORM);
    setEditId(null);
  };

  const handleDelete = (id) => {
    const data = reminders.filter((i) => i.id !== id);
    saveData(data);
    loadReminders();
  };

  const toggleActive = (r) => {
    const data = reminders.map((i) =>
      i.id === r.id ? { ...i, is_active: !i.is_active } : i
    );
    saveData(data);
    loadReminders();
  };

  const openEdit = (r) => {
    setForm(r);
    setEditId(r.id);
    setOpen(true);
  };

  const updateTime = (i, value) => {
    const times = [...form.times];
    times[i] = value;
    setForm({ ...form, times });
  };

  const addTime = () => {
    setForm({ ...form, times: [...form.times, "12:00"] });
  };

  const removeTime = (i) => {
    setForm({
      ...form,
      times: form.times.filter((_, idx) => idx !== i),
    });
  };

  return (
    <div className="p-6 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold text-center mb-6">
        Medication Reminders
      </h1>

      {/* BUTTON */}
      <div className="flex justify-center mb-6">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2" /> Add Medication
            </Button>
          </DialogTrigger>

          {/* FIXED MODAL */}
          <DialogContent className="max-h-[90vh] overflow-y-auto">

            <DialogHeader>
              <DialogTitle>
                {editId ? "Edit" : "Add"} Medication
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">

              <Input
                placeholder="Medication name"
                value={form.medication_name}
                onChange={(e) =>
                  setForm({ ...form, medication_name: e.target.value })
                }
              />

              <Input
                placeholder="Dosage"
                value={form.dosage}
                onChange={(e) =>
                  setForm({ ...form, dosage: e.target.value })
                }
              />

              {form.times.map((t, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    type="time"
                    value={t}
                    onChange={(e) => updateTime(i, e.target.value)}
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => removeTime(i)}
                  >
                    <X />
                  </Button>
                </div>
              ))}

              <div className="flex gap-2">
                <Button variant="outline" onClick={addTime}>
                  Add Time
                </Button>

                <Button className="flex-1" onClick={handleSave}>
                  Save
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {reminders.map((r) => (
          <Card key={r.id}>
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold">{r.medication_name}</p>
                <p className="text-sm text-gray-500">{r.dosage}</p>
              </div>

              <div className="flex gap-2">
                <Button size="icon" onClick={() => openEdit(r)}>
                  <Edit2 />
                </Button>

                <Button size="icon" onClick={() => toggleActive(r)}>
                  {r.is_active ? <ToggleRight /> : <ToggleLeft />}
                </Button>

                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => handleDelete(r.id)}
                >
                  <Trash2 />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}