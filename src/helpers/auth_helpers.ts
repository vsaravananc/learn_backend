import b from "bcrypt";

export const hash_it = (
    word: string,
    salt: number = 20
): Promise<string> => {
    return b.hash(word, salt);
};

export const verify_it = (
    hash: string, 
    password: string
): Promise<boolean> => {
    return b.compare(password, hash)
}
