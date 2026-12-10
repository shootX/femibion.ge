import assert from 'node:assert/strict'
import test from 'node:test'
import { pageTitle } from './seo.ts'

test('a shortened title still gets the brand when it fits', () => {
  const { absolute } = pageTitle('ბრექსტონ-ჰიქსის შეკუმშვები: როგორ განვასხვავოთ სავარჯიშო შეკუმშვები ნამდვილისგან')
  assert.equal(absolute, 'ბრექსტონ-ჰიქსის შეკუმშვები | Femibion Georgia')
})

test('a short title gets the long brand suffix', () => {
  assert.equal(pageTitle('ბლოგი').absolute, 'ბლოგი | Femibion Georgia')
})

test('a title that names Femibion gets no suffix', () => {
  const raw = 'Femibion 1 — დაგეგმვა და I ტრიმესტრი, 800 მკგ ფოლატი'
  assert.equal(pageTitle(raw).absolute, raw)
})

test('no title is longer than 60 characters', () => {
  for (const raw of [
    'იოგა ორსულობისას: სარგებელი, უსაფრთხოება და ვარჯიშები ტრიმესტრების მიხედვით',
    'ბანდაჟი ორსულობისას: როდის გჭირდებათ, როგორ ავირჩიოთ',
    'წესები და პირობები: მიწოდება, დაბრუნება, გადახდა',
  ]) {
    assert.ok(pageTitle(raw).absolute.length <= 60, pageTitle(raw).absolute)
  }
})
