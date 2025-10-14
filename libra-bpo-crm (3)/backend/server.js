// Current (using require)
const express = require('express');

// Should be (using import to match your ES6 modules)
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import clientRoutes from './routes/clients.js';