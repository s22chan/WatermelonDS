#version 450

// Copies an already composed picture to the surface. Keep this separate from
// VulkanSurfacePresenter.frag: on an Adreno 616, a full-screen copy took 4.9 ms
// of GPU time in that shader and 1.9 ms in this one.

layout(set = 0, binding = 0) uniform sampler2D uTexture;

layout(push_constant) uniform PresenterPushConstants
{
    uint drawMode;
} pushConstants;

layout(location = 0) in vec2 fragUv;
layout(location = 1) in float fragAlpha;

layout(location = 0) out vec4 outColor;

void main()
{
    vec3 color = texture(uTexture, fragUv).rgb;
    outColor = vec4(pushConstants.drawMode == 1u ? color.bgr : color, fragAlpha);
}
