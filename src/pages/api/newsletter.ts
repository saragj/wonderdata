import type { APIRoute } from 'astro';
import { MongoClient } from 'mongodb';

interface Subscriber {
  email: string;
  subscribedAt: string;
  source: string;
}

let client: MongoClient | null = null;

async function getCollection() {
  const uri = import.meta.env.MONGODB_URI;
  
  if (!uri) {
    throw new Error('MONGODB_URI no configurada');
  }

  if (!client) {
    client = new MongoClient(uri);
    await client.connect();
  }

  const db = client.db('wonderdata');
  return db.collection<Subscriber>('subscribers');
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Email es requerido' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!validateEmail(normalizedEmail)) {
      return new Response(
        JSON.stringify({ error: 'Email inválido' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const collection = await getCollection();

    const existingSubscriber = await collection.findOne({ email: normalizedEmail });

    if (existingSubscriber) {
      return new Response(
        JSON.stringify({ error: 'Este email ya está suscrito' }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const newSubscriber: Subscriber = {
      email: normalizedEmail,
      subscribedAt: new Date().toISOString(),
      source: 'website'
    };

    await collection.insertOne(newSubscriber);

    const count = await collection.countDocuments();

    console.log(`✅ Nueva suscripción: ${normalizedEmail} (Total: ${count})`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Suscripción exitosa',
        count
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Newsletter API error:', error);
    return new Response(
      JSON.stringify({ error: 'Error del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const GET: APIRoute = async () => {
  try {
    const collection = await getCollection();
    const subscribers = await collection.find({}).toArray();
    
    return new Response(
      JSON.stringify({ 
        count: subscribers.length,
        message: `${subscribers.length} suscriptores en la lista de espera`,
        subscribers: subscribers.map(s => ({ 
          email: s.email, 
          subscribedAt: s.subscribedAt 
        }))
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Newsletter API error:', error);
    return new Response(
      JSON.stringify({ error: 'Error del servidor' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};