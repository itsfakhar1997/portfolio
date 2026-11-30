const API = 'https://api.figma.com/v1';
const EXPORTABLE = new Set(['FRAME', 'SECTION', 'COMPONENT', 'GROUP']);

export function createFigmaClient(token, fetchImpl = fetch) {
  return async function get(path) {
    const response = await fetchImpl(`${API}${path}`, { headers: { 'X-Figma-Token': token } });
    if (response.ok) return response.json();
    const hint = {
      403: 'Check that the token is valid, has file read access, and belongs to an account that can open the file.',
      404: 'The file was not found.',
      429: 'Figma rate limit reached. Wait a while and try again.',
    }[response.status];
    throw new Error(`Figma request failed (${response.status}). ${hint ?? ''}`.trim());
  };
}

/** Every top-level frame with the project it appears to belong to (frame name first, then page name). */
export function listFrames(file, matchSlug) {
  return file.document.children.flatMap((page) =>
    (page.children ?? [])
      .filter((node) => EXPORTABLE.has(node.type))
      .map((node) => ({ id: node.id, name: node.name, page: page.name, slug: matchSlug(node.name) ?? matchSlug(page.name) })),
  );
}
