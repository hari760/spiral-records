import { getDBConnection } from '../db/db.js'

export async function getGenres(req, res) {

  try {

    const db = await getDBConnection()

    const genreRows = await db.all('SELECT DISTINCT genre FROM products')
    const genres = genreRows.map(row => row.genre)
    res.json(genres)

  } catch (err) {

    res.status(500).json({error: 'Failed to fetch genres', details: err.message})

  }
}

export async function getProducts(req, res) {




  try {

    const db = await getDBConnection()

    let query = 'SELECT * FROM products'
    let queries =[]
    let params = []

    const { genre, search } = req.query

    if (genre) {

      queries.push(' genre = ?')
      params.push(genre)

    } 
    if (search) {

      queries.push(' (title LIKE ? OR artist LIKE ? OR genre LIKE ?)')
      const searchPattern = `%${search}%`
      params.push(searchPattern, searchPattern, searchPattern)
      
    }
    
    if(queries.length >0){
        const reQuery=queries.join(' AND')
        query += ' WHERE' + reQuery
    }
    console.log(query)
    
    const products = await db.all(query, params)

    res.json(products)


  } catch (err) {

    res.status(500).json({error: 'Failed to fetch products', details: err.message})

  }

}