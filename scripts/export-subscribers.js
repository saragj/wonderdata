#!/usr/bin/env node

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

const DATA_DIR = join(process.cwd(), 'data');
const SUBSCRIBERS_FILE = join(DATA_DIR, 'subscribers.json');

function exportSubscribers() {
  if (!existsSync(SUBSCRIBERS_FILE)) {
    console.log('📭 No hay suscriptores todavía.');
    console.log(`   El archivo ${SUBSCRIBERS_FILE} no existe.`);
    return;
  }

  const data = JSON.parse(readFileSync(SUBSCRIBERS_FILE, 'utf-8'));
  const subscribers = data.subscribers || [];

  if (subscribers.length === 0) {
    console.log('📭 No hay suscriptores todavía.');
    return;
  }

  console.log(`\n✨ Total de suscriptores: ${subscribers.length}\n`);
  
  // CSV format
  console.log('═══════════════════════════════════════════════════════════');
  console.log('FORMATO CSV (para importar en Beehiiv/Mailchimp):');
  console.log('═══════════════════════════════════════════════════════════\n');
  console.log('email,subscribed_at,source');
  subscribers.forEach(sub => {
    console.log(`${sub.email},${sub.subscribedAt},${sub.source}`);
  });

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('LISTA SIMPLE (solo emails):');
  console.log('═══════════════════════════════════════════════════════════\n');
  subscribers.forEach(sub => {
    console.log(sub.email);
  });

  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('ESTADÍSTICAS:');
  console.log('═══════════════════════════════════════════════════════════\n');
  
  // Estadísticas por fuente
  const bySource = subscribers.reduce((acc, sub) => {
    acc[sub.source] = (acc[sub.source] || 0) + 1;
    return acc;
  }, {});
  
  console.log('Por fuente:');
  Object.entries(bySource).forEach(([source, count]) => {
    console.log(`  ${source}: ${count}`);
  });

  // Suscripciones por día
  const byDay = subscribers.reduce((acc, sub) => {
    const day = sub.subscribedAt.split('T')[0];
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});

  console.log('\nPor día:');
  Object.entries(byDay)
    .sort()
    .forEach(([day, count]) => {
      console.log(`  ${day}: ${count}`);
    });

  console.log('\n');
}

exportSubscribers();
