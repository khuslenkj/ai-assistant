type ChatTurn = {
    id: string
    prompt: string
    answer: string
}

type GenerateImage = {
    url: string
    prompt: string
}

type WorkSpace = {
    turns: ChatTurn[] ,
    pending: boolean
    image: GenerateImage | null
    send: (rawPrompt: string) => Promise<void>
}
