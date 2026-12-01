const db = require('./db');

async function migrate() {
    console.log('Ejecutando migración: columnas observaciones y comentario...');
    const queries = [
        'ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS observaciones TEXT',
        'ALTER TABLE facturas ADD COLUMN IF NOT EXISTS observaciones TEXT',
        'ALTER TABLE cotizacion_detalles ADD COLUMN IF NOT EXISTS comentario TEXT',
        'ALTER TABLE factura_detalles ADD COLUMN IF NOT EXISTS comentario TEXT',
        'ALTER TABLE nota_entrega_detalles ADD COLUMN IF NOT EXISTS comentario TEXT',
    ];
    for (const q of queries) {
        await db.runAsync(q);
        console.log('✓', q);
    }
    console.log('Migración completada.');
    process.exit(0);
}

migrate().catch(err => { console.error('Error en migración:', err); process.exit(1); });
