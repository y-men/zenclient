"use server";
import { SQLLiteConstraintRepository } from "@/db";
import type { IConstraint } from "@/model/types";

export async function updateConstraintValueServer(id: string, value: number, name: string, units: string) {
  const repo = new SQLLiteConstraintRepository();
  await repo.upsert({ id, name, units, value } as IConstraint);
}

// Batch update constraints
export async function updateManyConstraintsServer(updates: { id: string, value: number, name: string, units: string }[]) {
  const repo = new SQLLiteConstraintRepository();
  // Use Prisma transaction for batch updates
  // @ts-ignore
  const prisma = repo.prisma;
  await prisma.$transaction(
    updates.map(update =>
      prisma.constraint.update({
        where: { id: update.id },
        data: { value: update.value, name: update.name, units: update.units },
      })
    )
  );
}
