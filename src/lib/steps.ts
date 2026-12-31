export function stepFromHash(ids: readonly string[], hash: string): number | undefined {
    const index = ids.findIndex((id) => '#' + id === hash);
    return index < 0 ? undefined : index;
}

export function nextStep(active: number, last: number): number {
    return active === last ? 0 : active + 1;
}
