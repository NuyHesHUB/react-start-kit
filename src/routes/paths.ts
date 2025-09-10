/*=====================================================================*/
interface IPath {
	ROOT      : string,
    HOME      : string,
    POSTS     : string,
    CHART01   : string,
    CHART02   : string,
    TIPTAP    : string,
    NOT_FOUND : string,
}
/*=====================================================================*/

const PATHS: IPath = {
	ROOT      : '/',
	HOME      : '/',
	POSTS     : '/posts',
	CHART01   : '/chart01',
	CHART02   : '/chart02',
	TIPTAP    : '/tiptap',
	NOT_FOUND : '*'
} as const;

type PathKey = keyof typeof PATHS;

type PathValue = typeof PATHS[PathKey]

export { PATHS };

export type {
	PathKey,
	PathValue
};