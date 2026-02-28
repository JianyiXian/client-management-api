import { Request, Response } from 'express';
import { Client } from '../models/Client';

// Create a new client
export const createClient = async (req: Request, res: Response) => {
  try {
    const client = new Client(req.body);
    const savedClient = await client.save();
    res.status(201).json(savedClient);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Get all clients
export const getClients = async (req: Request, res: Response) => {
  try {
    const clients = await Client.find();
    res.status(200).json(clients);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single client by ID
export const getClientById = async (req: Request, res: Response) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.status(200).json(client);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Update a client by ID
export const updateClient = async (req: Request, res: Response) => {
  try {
    const updatedClient = await Client.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedClient) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.status(200).json(updatedClient);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a client by ID
export const deleteClient = async (req: Request, res: Response) => {
  try {
    const deletedClient = await Client.findByIdAndDelete(req.params.id);
    if (!deletedClient) {
      return res.status(404).json({ message: 'Client not found' });
    }
    res.status(200).json({ message: 'Client deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Add a family member to a client
export const addFamilyMember = async (req: Request, res: Response) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    client.familyMembers.push(req.body);
    const updatedClient = await client.save();
    res.status(200).json(updatedClient);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Update a family member
export const updateFamilyMember = async (req: Request, res: Response) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    const member = (client.familyMembers as any).id(req.params.memberId);
    if (!member) {
      return res.status(404).json({ message: 'Family member not found' });
    }

    member.set(req.body);
    const updatedClient = await client.save();
    res.status(200).json(updatedClient);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a family member
export const deleteFamilyMember = async (req: Request, res: Response) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }

    const member = (client.familyMembers as any).id(req.params.memberId);
    if (!member) {
      return res.status(404).json({ message: 'Family member not found' });
    }

    member.deleteOne();
    const updatedClient = await client.save();
    res.status(200).json(updatedClient);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

