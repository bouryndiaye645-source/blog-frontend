const formatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeStyle: 'short' })

export const formatDate = (iso) => formatter.format(new Date(iso))
