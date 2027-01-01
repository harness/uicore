/*
 * Copyright 2026 Harness Inc. All rights reserved.
 * Use of this source code is governed by the PolyForm Shield 1.0.0 license
 * that can be found in the licenses directory at the root of this repository, also available at
 * https://polyformproject.org/wp-content/uploads/2020/06/PolyForm-Shield-1.0.0.txt.
 */

import { readdirSync, readFileSync } from 'fs'
import { join } from 'path'

import { HarnessIcons } from './HarnessIcons'

describe('HarnessIcons', () => {
  test('registers the ai-sre-with-dark-text icon', () => {
    expect(HarnessIcons['ai-sre-with-dark-text']).toBeDefined()
  })

  test('registers the clickhouse icon', () => {
    expect(HarnessIcons.clickhouse).toBeDefined()
  })

  test('registers the netlify icon', () => {
    expect(HarnessIcons.netlify).toBeDefined()
  })

  test('registers the vegaload logo', () => {
    expect(HarnessIcons['vegaload-logo']).toBeDefined()
  })

  test('registers the vercel step icons', () => {
    expect(HarnessIcons['vercel-rollback']).toBeDefined()
    expect(HarnessIcons['vercel-fetch-edge-config']).toBeDefined()
    expect(HarnessIcons['vercel-update-edge-config']).toBeDefined()
  })

  test('contains no embedded raster images in icon sources', () => {
    const rasterIcons = readdirSync(__dirname)
      .filter(filename => filename.endsWith('.svg'))
      .filter(filename =>
        /<image\b|data:image\/(?:png|jpe?g);base64,/i.test(readFileSync(join(__dirname, filename), 'utf8'))
      )
      .sort()

    expect(rasterIcons).toEqual([])
  })
})
