// Type definitions for phpUnserialize
type phpscalar = string | number | boolean | null;
type phparray = Array<any> | Record<string, any>;
export type unserialized = phpscalar | phparray;
declare function phpUnserialize(phpstr: string): unserialized;
export default phpUnserialize;
