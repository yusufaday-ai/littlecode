/* LittleCode v3.4 — Sunucu Doğrulamalı Sınav & Ödev Supabase İstemci Bağdaştırıcısı
 * - Canlı Supabase migration uygulanana kadar yerel deneme modunu bozmaz.
 * - Migration uygulandığında `lc_start_exam_session` ve `lc_submit_and_grade_session` RPC'leri ile
 *   cevap anahtarını istemciye göndermeden sunucu tarafı puanlama ve öğretmen onay kuyruğunu çalıştırır.
 */
(function () {
  'use strict';

  function getClient() {
    if (window.lcSupabase) return window.lcSupabase;
    if (typeof sb !== 'undefined' && sb) return sb;
    return null;
  }

  async function probeServerReady(client) {
    const c = client || getClient();
    if (!c || typeof c.rpc !== 'function') return { ready: false, reason: 'no_client' };
    try {
      const { error } = await c.rpc('lc_start_exam_session', { p_exam_code: '__PROBE_NONE__', p_booklet: 'A' });
      if (!error) return { ready: true, reason: 'ok' };
      const msg = String(error.message || '');
      // RPC mevcutsa yetki/bulunamadı hatası döner; yoksa PGRST202 / does not exist döner
      if (/PGRST202|Could not find the function|does not exist/i.test(msg)) {
        return { ready: false, reason: 'migration_pending' };
      }
      return { ready: true, reason: 'rpc_reachable' };
    } catch {
      return { ready: false, reason: 'network_error' };
    }
  }

  async function startServerExam(examCode, booklet = 'A', client) {
    const c = client || getClient();
    if (!c) throw new Error('Supabase istemcisi bağlı değil.');
    const { data, error } = await c.rpc('lc_start_exam_session', {
      p_exam_code: String(examCode || '').trim(),
      p_booklet: booklet === 'B' ? 'B' : 'A'
    });
    if (error) throw new Error(error.message || 'Sınav oturumu başlatılamadı.');
    // Güvenlik doğrulaması: sunucu yanıtında asla cevap anahtarı bulunmamalıdır
    const raw = JSON.stringify(data || {});
    if (/"answer_key"|"hidden_tests"|"correct_answer"/i.test(raw)) {
      throw new Error('Güvenlik engeli: Sunucu yanıtında beklenmeyen gizli anahtar alanı algılandı.');
    }
    return data;
  }

  async function submitServerExam(sessionId, answers, client) {
    const c = client || getClient();
    if (!c) throw new Error('Supabase istemcisi bağlı değil.');
    const { data, error } = await c.rpc('lc_submit_and_grade_session', {
      p_session_id: sessionId,
      p_answers: answers || {}
    });
    if (error) throw new Error(error.message || 'Sınav teslimi başarısız.');
    return data;
  }

  async function createClassAssignment(payload, client) {
    const c = client || getClient();
    if (!c) throw new Error('Supabase istemcisi bağlı değil.');
    const { data, error } = await c.from('lc_assignments').insert([payload]).select().single();
    if (error) throw new Error(error.message || 'Ödev kaydedilemedi.');
    return data;
  }

  async function reviewSubmission(submissionId, score, feedback, client) {
    const c = client || getClient();
    if (!c) throw new Error('Supabase istemcisi bağlı değil.');
    const { data, error } = await c
      .from('lc_assignment_submissions')
      .update({ teacher_score: score, teacher_feedback: feedback, status: 'reviewed', reviewed_at: new Date().toISOString() })
      .eq('id', submissionId)
      .select()
      .single();
    if (error) throw new Error(error.message || 'Geri bildirim kaydedilemedi.');
    return data;
  }

  window.LCSupabaseExamClient = {
    probeServerReady,
    startServerExam,
    submitServerExam,
    createClassAssignment,
    reviewSubmission
  };
})();
