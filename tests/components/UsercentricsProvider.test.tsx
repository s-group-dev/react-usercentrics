import { act, cleanup, fireEvent, renderHook } from '@testing-library/react'
import React, { type ReactNode, StrictMode } from 'react'
import { afterEach, describe, it, vi } from 'vitest'

import { UsercentricsProvider } from '../../src/components/UsercentricsProvider.js'
import { useAreAllConsentsAccepted } from '../../src/hooks/use-are-all-consents-accepted.js'
import { useHasServiceConsent } from '../../src/hooks/use-has-service-consent.js'
import type { ConsentDetails, UCWindow } from '../../src/types.js'

const details = (given: boolean): ConsentDetails => ({
    consent: {
        status: given ? 'ALL_ACCEPTED' : 'ALL_DENIED',
        required: false,
        language: 'en',
        setting: { id: 'test', type: 'test', version: '1' },
    },
    services: { 'test-id': { name: 'Test', consent: { given, type: 'EXPLICIT' } } },
})

const wrapper = ({ children }: { children: ReactNode }) => (
    <StrictMode>
        <UsercentricsProvider strictMode>{children}</UsercentricsProvider>
    </StrictMode>
)

describe('Usercentrics', () => {
    describe('components', () => {
        describe('UsercentricsProvider', () => {
            afterEach(() => {
                cleanup()
                localStorage.clear()
                delete (window as UCWindow).__ucCmp
                vi.useRealTimers()
            })

            it('should read accepted consent on UC_UI_INITIALIZED without UC_CONSENT', async ({ expect }) => {
                const { result } = renderHook(() => useHasServiceConsent('test-id'), { wrapper })
                ;(window as UCWindow).__ucCmp = {
                    getConsentDetails: () => Promise.resolve(details(true)),
                } as UCWindow['__ucCmp']

                await act(async () => {
                    fireEvent(window, new Event('UC_UI_INITIALIZED'))
                })

                expect(result.current).toBe(true)
            })

            it('should read denied consent on UC_UI_INITIALIZED without UC_CONSENT', async ({ expect }) => {
                const { result } = renderHook(() => useHasServiceConsent('test-id'), { wrapper })
                ;(window as UCWindow).__ucCmp = {
                    getConsentDetails: () => Promise.resolve(details(false)),
                } as UCWindow['__ucCmp']

                await act(async () => {
                    fireEvent(window, new Event('UC_UI_INITIALIZED'))
                })

                expect(result.current).toBe(false)
            })

            it('should keep consent unknown while initialization details are pending', async ({ expect }) => {
                const deferred = Promise.withResolvers<ConsentDetails>()
                const { result } = renderHook(() => [useHasServiceConsent('test-id'), useAreAllConsentsAccepted()], {
                    wrapper,
                })
                ;(window as UCWindow).__ucCmp = { getConsentDetails: () => deferred.promise } as UCWindow['__ucCmp']

                fireEvent(window, new Event('UC_UI_INITIALIZED'))
                expect(result.current).toEqual([null, null])

                await act(async () => deferred.resolve(details(false)))
                expect(result.current).toEqual([false, false])
            })

            it('should read consents when the CMP already exists at mount', async ({ expect }) => {
                const deferred = Promise.withResolvers<ConsentDetails>()
                ;(window as UCWindow).__ucCmp = { getConsentDetails: () => deferred.promise } as UCWindow['__ucCmp']
                const { result } = renderHook(() => useHasServiceConsent('test-id'), { wrapper })

                expect(result.current).toBe(null)
                await act(async () => deferred.resolve(details(true)))
                expect(result.current).toBe(true)
            })

            it('should ignore a pending result from a cleaned-up StrictMode effect', async ({ expect }) => {
                const first = Promise.withResolvers<ConsentDetails>()
                const second = Promise.withResolvers<ConsentDetails>()
                const getConsentDetails = vi
                    .fn<() => Promise<ConsentDetails>>()
                    .mockReturnValueOnce(first.promise)
                    .mockReturnValueOnce(second.promise)
                ;(window as UCWindow).__ucCmp = {
                    getConsentDetails: () => getConsentDetails(),
                } as UCWindow['__ucCmp']
                const { result } = renderHook(() => useHasServiceConsent('test-id'), { wrapper, reactStrictMode: true })

                await act(async () => first.resolve(details(true)))
                expect(result.current).toBe(null)
                await act(async () => second.resolve(details(false)))
                expect(result.current).toBe(false)
            })

            it('should keep a newer consent event when pending initialization resolves', async ({ expect }) => {
                const deferred = Promise.withResolvers<ConsentDetails>()
                const { result } = renderHook(() => useHasServiceConsent('test-id'), { wrapper })
                ;(window as UCWindow).__ucCmp = { getConsentDetails: () => deferred.promise } as UCWindow['__ucCmp']
                fireEvent(window, new Event('UC_UI_INITIALIZED'))

                fireEvent(window, new CustomEvent('UC_CONSENT', { detail: details(false) }))
                expect(result.current).toBe(false)
                await act(async () => deferred.resolve(details(true)))
                expect(result.current).toBe(false)

                fireEvent(window, new CustomEvent('UC_CONSENT', { detail: details(true) }))
                expect(result.current).toBe(true)
                fireEvent(window, new CustomEvent('UC_CONSENT', { detail: details(false) }))
                expect(result.current).toBe(false)
            })

            it('should still throw for an unknown service after initialization', async ({ expect }) => {
                const deferred = Promise.withResolvers<ConsentDetails>()
                ;(window as UCWindow).__ucCmp = { getConsentDetails: () => deferred.promise } as UCWindow['__ucCmp']
                renderHook(() => useHasServiceConsent('unknown-id'), { wrapper })

                await expect(act(async () => deferred.resolve(details(true)))).rejects.toThrow(
                    'Usercentrics Service not found for id "unknown-id"',
                )
            })

            it('should still throw when a later consent event omits the service', async ({ expect }) => {
                ;(window as UCWindow).__ucCmp = {
                    getConsentDetails: () => Promise.resolve(details(true)),
                } as UCWindow['__ucCmp']
                await act(async () => {
                    renderHook(() => useHasServiceConsent('test-id'), { wrapper })
                })

                const missing = details(true)
                missing.services = {}
                expect(() => fireEvent(window, new CustomEvent('UC_CONSENT', { detail: missing }))).toThrow(
                    'Usercentrics Service not found for id "test-id"',
                )
            })
        })
    })
})
