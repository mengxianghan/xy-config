import { describe, expect, it } from 'vitest'
import { createConfig } from '../src'

const config = createConfig({
  app: {
    name: 'xy-config',
    zero: 0,
    enable: true,
  },
})

describe('get', () => {
  it('获取-字符串', () => {
    expect(config.get('app.name')).toEqual('xy-config')
  })
  it('获取-数字', () => {
    expect(config.get('app.zero')).toEqual(0)
  })
  it('获取-布尔', () => {
    expect(config.get('app.enable')).toEqual(true)
  })
})

describe('isEqual', () => {
  it('对比-字符串', () => {
    expect(config.isEqual('app.name', 'xy-config')).toBeTruthy()
  })
  it('对比-数字', () => {
    expect(config.isEqual('app.zero', 0)).toBeTruthy()
  })
  it('对比-布尔', () => {
    expect(config.isEqual('app.enable', true)).toBeTruthy()
  })
})

describe('includes', () => {
  it('包含-数组', () => {
    expect(config.includes('app.name', ['xy-config'])).toBeTruthy()
  })
  it('包含-字符串', () => {
    expect(config.includes('app.name', 'config')).toBeFalsy()
  })
  it('包含-数字', () => {
    expect(config.includes('app.zero', [0])).toBeTruthy()
  })
  it('包含-布尔', () => {
    expect(config.includes('app.enable', [true])).toBeTruthy()
  })
})
