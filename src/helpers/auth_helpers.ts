import b from "bcrypt";

export const hash_it = (
    word: string,
    salt: number = 20
): Promise<string> => {
    return b.hash(word, salt);
};
