import { useEffect, useState } from "react";
import { CategoryService } from "@/services/api";
import type { Category } from "@/data/mockData";
import { Loader } from "@/components/Loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Pencil, Trash2, FolderTree } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CategoryService.list().then(setCategories).finally(() => setLoading(false));
  }, []);

  const addCategory = () => {
    toast({ title: "Opening category form..." });
  };

  const remove = (id: string) => {
    if (!confirm("Delete this category? This might affect products.")) return;
    setCategories((cur) => cur.filter((c) => c.id !== id));
    toast({ title: "Category disabled" });
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Category Management</h1>
          <p className="text-muted-foreground text-sm">Organise platform taxonomy and structure.</p>
        </div>
        <Button onClick={addCategory} className="bg-accent hover:bg-accent/90">
          <Plus className="h-4 w-4 mr-2" /> New Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="bg-card border border-border/50 rounded-lg p-4 flex items-center justify-between hover:shadow-sm transition-shadow group">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <FolderTree className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.count.toLocaleString()} products</p>
              </div>
            </div>
            <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
              <Button size="icon" variant="ghost" className="h-8 w-8 text-blue-600"><Pencil className="h-3 w-3" /></Button>
              <Button size="icon" variant="ghost" onClick={() => remove(c.id)} className="h-8 w-8 text-destructive"><Trash2 className="h-3 w-3" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
