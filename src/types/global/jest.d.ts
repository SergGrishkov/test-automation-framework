import 'expect';

declare module 'expect' {
    interface Matchers<R> {
        toBeIncludeDataFromArray(arr: any[]): R;
    }
}