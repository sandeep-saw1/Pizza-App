import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Customizer(){
  const loc = useLocation();
  const navigate = useNavigate();
  const [bases, setBases] = useState([]);
  const [sauces, setSauces] = useState([]);
  const [cheeses, setCheeses] = useState([]);
  const [veggies, setVeggies] = useState([]);
  const [meats, setMeats] = useState([]);
  const [selected, setSelected] = useState({
    baseId: loc.state?.baseId || '',
    sauceId: '', cheeseId: '', veggiesIds: [], meatsIds: [], qty:1
  });

  useEffect(()=> {
    API.get('/pizzas').then(res => {
      const arr = res.data;
      setBases(arr.filter(i => i.type==='base'));
      setSauces(arr.filter(i => i.type==='sauce'));
      setCheeses(arr.filter(i => i.type==='cheese'));
      setVeggies(arr.filter(i => i.type==='veggie'));
      setMeats(arr.filter(i => i.type==='meat'));
    });
  }, []);

  const calculatePrice = () => {
    let price = 0;
    const byId = (id) => [...bases, ...sauces, ...cheeses, ...veggies, ...meats].find(x=>x._id===id);
    if(selected.baseId) price += byId(selected.baseId)?.price || 0;
    if(selected.sauceId) price += byId(selected.sauceId)?.price || 0;
    if(selected.cheeseId) price += byId(selected.cheeseId)?.price || 0;
    (selected.veggiesIds||[]).forEach(v => price += byId(v)?.price || 0);
    (selected.meatsIds||[]).forEach(m => price += byId(m)?.price || 0);
    return price * (selected.qty || 1);
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({
      baseId: selected.baseId, sauceId: selected.sauceId, cheeseId: selected.cheeseId,
      veggiesIds: selected.veggiesIds, meatsIds: selected.meatsIds, qty: selected.qty,
      price: calculatePrice()
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    navigate('/cart');
  };

  return (
    <div>
      <h1 className="text-2xl mb-4">Customize your pizza</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded">
          <label>Base</label>
          <select value={selected.baseId} onChange={e=>setSelected({...selected, baseId:e.target.value})} className="w-full p-2 border">
            <option value="">Pick base</option>
            {bases.map(b=> <option key={b._id} value={b._id}>{b.name} - ₹{b.price}</option>)}
          </select>

          <label className="mt-2">Sauce</label>
          <select value={selected.sauceId} onChange={e=>setSelected({...selected, sauceId:e.target.value})} className="w-full p-2 border">
            <option value="">Pick sauce</option>
            {sauces.map(s=> <option key={s._id} value={s._id}>{s.name} - ₹{s.price}</option>)}
          </select>

          <label className="mt-2">Cheese</label>
          <select value={selected.cheeseId} onChange={e=>setSelected({...selected, cheeseId:e.target.value})} className="w-full p-2 border">
            <option value="">Pick cheese</option>
            {cheeses.map(c=> <option key={c._id} value={c._id}>{c.name} - ₹{c.price}</option>)}
          </select>

          <label className="mt-2">Veggies (multi)</label>
          <div className="grid grid-cols-2 gap-2">
            {veggies.map(v => (
              <label key={v._id} className="inline-flex items-center">
                <input type="checkbox" value={v._id} checked={selected.veggiesIds.includes(v._id)}
                  onChange={e=>{
                    const id = e.target.value;
                    setSelected(prev=>{
                      const set = new Set(prev.veggiesIds || []);
                      if(set.has(id)) set.delete(id); else set.add(id);
                      return {...prev, veggiesIds: [...set]};
                    });
                  }} />
                <span className="ml-2">{v.name} (₹{v.price})</span>
              </label>
            ))}
          </div>

          <label className="mt-2">Meats (multi)</label>
          <div className="grid grid-cols-2 gap-2">
            {meats.map(m => (
              <label key={m._id} className="inline-flex items-center">
                <input type="checkbox" value={m._id} checked={selected.meatsIds.includes(m._id)}
                  onChange={e=>{
                    const id = e.target.value;
                    setSelected(prev=>{
                      const set = new Set(prev.meatsIds || []);
                      if(set.has(id)) set.delete(id); else set.add(id);
                      return {...prev, meatsIds: [...set]};
                    });
                  }} />
                <span className="ml-2">{m.name} (₹{m.price})</span>
              </label>
            ))}
          </div>

          <label className="mt-2">Quantity</label>
          <input type="number" min="1" value={selected.qty} onChange={e=>setSelected({...selected, qty: Number(e.target.value)})} className="w-24 p-2 border" />
          <div className="mt-4">
            <div className="font-bold">Total: ₹{calculatePrice()}</div>
            <button onClick={addToCart} className="mt-2 px-4 py-2 bg-yellow-500 rounded text-white">Add to cart</button>
          </div>
        </div>

        <div className="p-4 bg-white rounded">
          <h3 className="font-semibold">Preview</h3>
          <p>Base: {bases.find(b=>b._id===selected.baseId)?.name || '-'}</p>
          <p>Sauce: {sauces.find(s=>s._id===selected.sauceId)?.name || '-'}</p>
          <p>Cheese: {cheeses.find(c=>c._id===selected.cheeseId)?.name || '-'}</p>
          <p>Veggies: {(selected.veggiesIds||[]).map(id=>veggies.find(v=>v._id===id)?.name).filter(Boolean).join(', ') || '-'}</p>
          <p>Meats: {(selected.meatsIds||[]).map(id=>meats.find(m=>m._id===id)?.name).filter(Boolean).join(', ') || '-'}</p>
        </div>
      </div>
    </div>
  );
}
