export type Library = {
    id: string
    name: string
    icon: string
}

export type LibraryItem = {
    id: string
    title: string
    subtitle: string
    description: string
    publisher: string
    isbn: string
    publishedYear: string
    language: string
    authors: Author[]
    narrators: Author[]
    genres: string[]
    tags: string[]
    format?: string
    series: SeriesMembership[]
    addedAt: string
}

export type SeriesMembership = {
    name: string
    sequence?: string | number | null
}

export type Author = {
    name: string
}
