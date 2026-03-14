import { Card, CardContent } from "@/components/ui/card";
import type { KpiTile } from "@/lib/simulations/types";

interface KpiTilesProps {
  tiles: KpiTile[];
}

export function KpiTiles({ tiles }: KpiTilesProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {tiles.map((tile) => (
        <Card key={tile.label}>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-slate-500">{tile.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {tile.value}
            </p>
            {tile.benchmark && (
              <p className="mt-2 text-xs text-slate-500">{tile.benchmark}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
