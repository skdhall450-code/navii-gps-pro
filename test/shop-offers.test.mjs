import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { shopOffers, getShopOfferPrice, getShopEnquiryUrl, SHOP_EXTRA_CHARGES, SHOP_GST_PERCENT } from '../lib/shop-offers.ts';
const byId = id => shopOffers.find(offer => offer.id === id);

test('owner device prices are ex-GST and GST is calculated independently', () => {
  assert.equal(SHOP_GST_PERCENT, 18);
  assert.deepEqual(SHOP_EXTRA_CHARGES, { airtelSim12MonthsInr: 540, softwarePlatform12MonthsInr: 150, shippingHandlingInr: 250 });
  for (const [id, base, gst, total] of [['g17',1200,216,1416],['bt50',1200,216,1416],['gx03',1500,270,1770],['gs900',1500,270,1770],['s15',3000,540,3540],['obd',2000,360,2360],['ai-dashcam',7000,1260,8260],['non-ai-dashcam',5000,900,5900]]) {
    assert.equal(byId(id).variants[0].baseInr, base);
    assert.deepEqual(getShopOfferPrice(base), {basePaise:base*100,gstPaise:gst*100,totalPaise:total*100});
  }
  assert.equal(byId('g17').mrpInr,2500);
  assert.equal(byId('bt50').mrpInr,3000);
  assert.equal(byId('gx03').mrpInr,3500);
  assert.equal(byId('s15').mrpInr,5600);
});

test('AIS 140 validity choices remain separate options', () => {
  assert.equal(byId('ais140').mrpInr,undefined);
  assert.deepEqual(byId('ais140').variants.map(v=>[v.id,v.label,v.baseInr]),[['one-year','1-year validity',5000],['two-years','2-year validity',6500]]);
});

test('GX03 and S15 have separate canonical product pages without invented photos', () => {
  for (const [id,href] of [['gx03','/products/gx03-gps-tracker'],['s15','/products/s15-wireless-magnetic-gps-tracker']]) {
    assert.equal(byId(id).image,undefined);
    assert.equal(byId(id).productHref,href);
  }
  for (const id of ['ais140','obd','ai-dashcam','non-ai-dashcam']) assert.equal(byId(id).image,undefined);
});

test('WhatsApp enquiry lists device price and GST but quotes all extras separately', () => {
  for (const offer of shopOffers) for (const variant of offer.variants) {
    const url=new URL(getShopEnquiryUrl(offer,variant));
    assert.equal(url.origin,'https://wa.me');
    assert.equal(url.pathname,'/917717394007');
    const message=url.searchParams.get('text');
    const price=getShopOfferPrice(variant.baseInr);
    assert.ok(message.includes(offer.name));
    assert.ok(message.includes(variant.label));
    assert.ok(message.includes('INR ' + (price.basePaise/100).toFixed(2)));
    assert.ok(message.includes('INR ' + (price.gstPaise/100).toFixed(2)));
    if (['g17','bt50','gx03','gs900','s15','obd','ais140'].includes(offer.id)) {
      assert.ok(message.includes('Airtel IoT SIM, 12 months INR 540.00 + GST INR 97.20'));
      assert.ok(message.includes('NAVII GPS software/platform, 12 months INR 150.00 + GST INR 27.00'));
      assert.ok(message.includes('shipping/handling INR 250.00 + GST INR 45.00'));
    } else {
      assert.ok(message.includes('Shipping/handling and installation are additional charges'));
    }
    assert.match(message,/confirm current charges/);
    assert.doesNotMatch(message,/Estimated combined|Estimated final payable|Airtel SIM · 12 months|Software platform fee: INR 150|Shipping & handling: INR 250/);
  }
});

test('invalid device price inputs fail safely', () => {
  for (const amount of [-1,NaN,Infinity,Number.MAX_VALUE]) assert.throws(()=>getShopOfferPrice(amount),RangeError);
});

test('Shop Now does not display estimated combined totals or final payable', () => {
  const page=fs.readFileSync('app/shop-now/page.tsx','utf8');
  assert.match(page,/<ShopOffers \/>/);
  assert.doesNotMatch(page,/G17 first-year package|More models coming/);
  const cards=fs.readFileSync('components/shop/ShopOffers.tsx','utf8');
  assert.doesNotMatch(cards,/Total incl\. GST|Final payable|Estimated combined|round-off/i);
  assert.match(cards,/quoted separately/);
  assert.match(cards,/A complete order amount can be provided once these extra charges are confirmed/);
});

test('the catalogue contains nine offers and ten model/validity variants', () => {
  assert.equal(shopOffers.length,9);
  assert.equal(shopOffers.flatMap(o=>o.variants).length,10);
});
